<template>
  <div class="py-5" id="generationPage_top"></div>

  <div class="glowBehindBlock-1" v-show="!generationDone" id="genNotDoneDiv">
    <div class="container-custom1920 px-4 py-5">
      <h1 class="pb-4 mb-5 mr-auto text-center text-uppercase">
        Настройте параметры вашего будущего цветника
      </h1>
      <div>
        <form @submit.prevent="gardenSubmit" class="gensettings p-5 g-4 rounded border-bshtr-green1">
          <div id="gen_gensettings_fields" style="max-width: 1000px">
            <div>
              <div class="options-group-1">
                <h4 class="text-start">Период цветения</h4>
                <VueSlider ref="slider" v-model="sliderValue" :marks="sliderMarks" :min="5" :max="9"
                  class="m-5 mt-3 mx-0">
                </VueSlider>
              </div>
            </div>
            <div class="row">
              <div class="options-group-2 col py-4 d-flex flex-column">
                <h4 class="text-start text-truncate">Освещённость</h4>
                <div class="text-start whiteBlock text-black p-3 rounded border-bshtr-contrastgreen"
                  style="flex-grow: 1">
                  <div class="form-check d-flex justify-content-start align-items-center mb-2">
                    <div>
                      <input class="form-check-input" type="radio" name="lightnessradio" id="lightnessradio1"
                        v-model="formData.light" value="sun" />
                    </div>

                    <label class="form-check-label h5 fw-normal m-0 px-1" for="lightnessradio1"
                      style="min-width: 100px">
                      Солнце
                    </label>
                    <img class="px-1" src="@assets/img/icon_lightIcon_1_sun.svg" alt="icon_lightIcon_1_sun" />
                  </div>
                  <div class="form-check d-flex justify-content-start align-items-center mb-2">
                    <div>
                      <input class="form-check-input" type="radio" name="lightnessradio" id="lightnessradio2"
                        v-model="formData.light" value="halfbody" />
                    </div>

                    <label class="form-check-label h5 fw-normal m-0 px-1" for="lightnessradio2"
                      style="min-width: 100px">
                      Полутень
                    </label>
                    <img class="px-1" src="@assets/img/icon_lightIcon_2_halfsun.svg" alt="icon_lightIcon_2_halfsun" />
                  </div>
                  <div class="form-check d-flex justify-content-start align-items-center mb-2">
                    <div>
                      <input class="form-check-input" type="radio" name="lightnessradio" id="lightnessradio3"
                        v-model="formData.light" value="shadow" />
                    </div>

                    <label class="form-check-label h5 fw-normal m-0 px-1" for="lightnessradio3"
                      style="min-width: 100px">
                      Тень
                    </label>
                    <img class="px-1" src="@assets/img/icon_lightIcon_3_cloudyDay.svg"
                      alt="icon_lightIcon_3_cloudyDay" />
                  </div>
                </div>
              </div>
              <div class="options-group-3 col py-4 d-flex flex-column">
                <h4 class="text-start text-truncate">Режим полива</h4>
                <div class="text-start whiteBlock text-black p-3 rounded border-bshtr-contrastgreen"
                  style="flex-grow: 1">
                  <div class="form-check d-flex justify-content-start align-items-center mb-2" style="max-width: 280px">
                    <div>
                      <input class="form-check-input" type="radio" name="wateringMode" id="wateringMode1"
                        v-model="formData.watering" value="often" />
                    </div>
                    <label class="form-check-label h5 fw-normal m-0 px-1" for="wateringMode1">
                      частый
                    </label>
                    <img class="px-1" src="@assets/img/icon_note_circle.svg" alt="icon_note_circle" v-tooltip.top="{
                      value: 'ежедневно',
                      pt: {
                        text: 'bg-white text-black',
                      },
                    }" type="text" placeholder="Top" />
                  </div>

                  <div class="form-check d-flex justify-content-start align-items-center mb-2" style="max-width: 280px">
                    <div>
                      <input class="form-check-input" type="radio" name="wateringMode" id="wateringMode2"
                        v-model="formData.watering" value="welldone" />
                    </div>
                    <label class="form-check-label h5 fw-normal m-0 px-1" for="wateringMode2">
                      умеренный
                    </label>
                    <img class="px-1" src="@assets/img/icon_note_circle.svg" alt="icon_note_circle" v-tooltip.top="{
                      value: 'через 2-3 дня',
                      pt: {
                        text: 'bg-white text-black',
                      },
                    }" type="text" placeholder="Top" />
                  </div>
                  <div class="form-check d-flex justify-content-start align-items-center mb-2" style="max-width: 280px">
                    <div>
                      <input class="form-check-input" type="radio" name="wateringMode" id="wateringMode3"
                        v-model="formData.watering" value="rare" />
                    </div>
                    <label class="form-check-label h5 fw-normal m-0 px-1" for="wateringMode3">
                      редкий
                    </label>
                    <img class="px-1" src="@assets/img/icon_note_circle.svg" alt="icon_note_circle" v-tooltip.top="{
                      value: 'раз в неделю',
                      pt: {
                        text: 'bg-white text-black',
                      },
                    }" type="text" placeholder="Top" />
                  </div>
                  <div class="form-check d-flex justify-content-start align-items-center mb-2" style="max-width: 280px">
                    <div>
                      <input class="form-check-input" type="radio" name="wateringMode" id="wateringMode4"
                        v-model="formData.watering" value="dry" />
                    </div>
                    <label class="form-check-label h5 fw-normal m-0 px-1" for="wateringMode4">
                      сухой
                    </label>
                    <img class="px-1" src="@assets/img/icon_note_circle.svg" alt="icon_note_circle" v-tooltip.top="{
                      value: 'опрыскивание',
                      pt: {
                        text: 'bg-white text-black',
                      },
                    }" type="text" placeholder="Top" />
                  </div>
                </div>
              </div>
              <div class="options-group-4 col py-4 d-flex flex-column justify-content-between">
                <div id="formColors1" class="align-self-start w-100">
                  <h4 class="text-start text-truncate">Основной цвет</h4>
                  <div
                    class="whiteBlock p-2 rounded border-bshtr-contrastgreen d-flex flex-wrap justify-content-around">
                    <div>
                      <input v-for="garden in garden_colors" :key="garden"
                        class="form-check-input form-check-input-black p-3 m-1 rounded" :class="{
                          colorPicker_white: garden === 'белый',
                          colorPicker_red: garden === 'красный',
                          colorPicker_yellow: garden === 'желтый',
                          colorPicker_green: garden === 'зеленый',
                          colorPicker_blue: garden === 'синий',
                          colorPicker_purple: garden === 'фиолетовый',
                          colorPicker_pink: garden === 'розовый',
                        }" v-tooltip.top="{
                          value: garden,
                          pt: {
                            text: 'bg-white text-black',
                          },
                        }" type="radio" name="maincolorradio" v-model="formData.color_main" :value="garden" />
                    </div>
                  </div>
                </div>
                <div id="formColors2" class="align-self-end mt-auto w-100">
                  <h4 class="text-start text-truncate">Дополнительный цвет</h4>
                  <div
                    class="whiteBlock p-2 rounded border-bshtr-contrastgreen d-flex flex-wrap justify-content-around">
                    <div>
                      <input v-for="garden1 in garden_colors" :key="garden1"
                        class="form-check-input form-check-input-black p-3 m-1 rounded" :class="{
                          colorPicker_white: garden1 === 'белый',
                          colorPicker_red: garden1 === 'красный',
                          colorPicker_yellow: garden1 === 'желтый',
                          colorPicker_green: garden1 === 'зеленый',
                          colorPicker_blue: garden1 === 'синий',
                          colorPicker_purple: garden1 === 'фиолетовый',
                          colorPicker_pink: garden1 === 'розовый',
                        }" v-tooltip.top="{
                          value: garden1,
                          pt: {
                            text: 'bg-white text-black',
                          },
                        }" type="radio" name="othercolorradio" aria-label="..." v-model="formData.color_other"
                        :value="garden1" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mt-5">
              <Button class="px-4 py-2" type="submit" label="Сгенерировать" severity="secondary" :loading="loading"></Button>
              <p v-if="generationError" class="mt-3 mb-0 text-danger" role="alert">
                {{ generationError }}
              </p>
            </div>
          </div>
          <div>
            <img src="" style="width: 500px" />
          </div>
        </form>
      </div>
    </div>
  </div>

  <div class="glowBehindBlock-1" v-show="generationDone" id="generationBlock_whenDone">
    <div class="container-custom1920 px-4 py-5">
      <h1 class="pb-4 mr-auto text-center text-uppercase">Результат</h1>
      <div class="row">
        <div class="col gradient-block-1 p-5 rounded border-bshtr-green1 mt-4" id="result_text">
          <div id="results_1" class="pb-4">
            <div class="h3 fw-normal pb-3 text-truncate">Период цветения</div>
            <div class="row">
              <div class="col">
                <div class="h5 fw-normal">Начало:</div>
                <div class="h6 fw-normal">
                  {{ sliderMarks[Number(formData.period_bloosom_start)].label }}
                </div>
              </div>
              <div class="col">
                <div class="h5 fw-normal">Конец:</div>
                <div class="h6 fw-normal">
                  {{ sliderMarks[Number(formData.period_bloosom_end)].label }}
                </div>
              </div>
            </div>
          </div>
          <div id="results_2" class="row pb-4">
            <div id="results_2-1" class="col mb-2">
              <div class="h3 fw-normal pb-2">Освещённость</div>

              <div class="d-flex justify-content-start align-items-center mb-2">
                <label class="form-check-label h5 fw-normal m-0 px-1 align-text-top" for="lightnessradio1"
                  style="min-width: 100px">
                  {{ generationResults_shadow[formData.light].label }}
                </label>
                <div style="height: 100%">
                  <img class="px-1 svgIcon_whiteFill" :src="generationResults_shadow[formData.light].icon" alt="icon_lightIcon_1_sun" />
                </div>
              </div>
            </div>
            <div id="results_2-2" class="col">
              <div class="h3 fw-normal pb-2 text-truncate">Режим полива</div>
              <div class="d-flex justify-content-start align-items-center mb-2" style="max-width: 224px">
                <label class="form-check-label h5 fw-normal m-0 px-1" for="lightnessradio1" style="min-width: 64px">
                  {{ generationResults_watering[formData.watering].label }}
                </label>
                <img class="px-1 svgIcon_whiteFill" src="@assets/img/icon_note_circle.svg" alt="icon_lightIcon_1_sun"
                  v-tooltip.top="{
                    value:
                      generationResults_watering[formData.watering].label,
                    pt: {
                      text: 'bg-white text-black',
                    },
                  }" />
              </div>
            </div>
          </div>
          <div id="results_3" class="pb-4">
            <div class="h3 fw-normal pb-2">Цветовая гамма</div>
            <div
              class="d-inline-flex align-items-center justify-content-start p-3 py-2 whiteBlock rounded border-bshtr-contrastgreen">
              <div class="" v-if="formData.color_main != null">
                <div class="border-dark p-3 m-1 rounded border-bshtr-green1" :class="{
                  colorPicker_white: formData.color_main === 'белый',
                  colorPicker_red: formData.color_main === 'красный',
                  colorPicker_yellow: formData.color_main === 'желтый',
                  colorPicker_green: formData.color_main === 'зеленый',
                  colorPicker_blue: formData.color_main === 'синий',
                  colorPicker_purple: formData.color_main === 'фиолетовый',
                  colorPicker_pink: formData.color_main === 'розовый',
                }" v-tooltip.top="{
                  value: formData.color_main,
                  pt: {
                    text: 'bg-white text-black',
                  },
                }"></div>
              </div>
              <div class="" v-if="formData.color_other != null">
                <div class="border-dark p-3 m-1 rounded border-bshtr-green1" :class="{
                  colorPicker_white: formData.color_other === 'белый',
                  colorPicker_red: formData.color_other === 'красный',
                  colorPicker_yellow: formData.color_other === 'желтый',
                  colorPicker_green: formData.color_other === 'зеленый',
                  colorPicker_blue: formData.color_other === 'синий',
                  colorPicker_purple: formData.color_other === 'фиолетовый',
                  colorPicker_pink: formData.color_other === 'розовый',
                }" v-tooltip.top="{
                  value: formData.color_other,
                  pt: {
                    text: 'bg-white text-black',
                  },
                }"></div>
              </div>
            </div>
          </div>
          <div id="results_4_buttons" class="py-4">
            <Button class="px-4 py-2 btn-outline-success me-2 mb-3 fw-normal" type="submit" label="Редактировать"
              severity="success" :loading="loading" @click="switchToGeneration"></Button>
            <Button class="px-4 py-2 btn-outline-success me-2 mb-3 fw-normal" type="submit" label="Скачать материалы"
              :disabled="flowersGeneratedList.length === 0 || loading" severity="success" :loading="loading"
              @click="createAndDownloadPdfWithLoading"></Button>
          </div>
          <div id="results_5_generate">
            <Button class="px-4 py-2" type="submit" label="Сгенерировать" severity="secondary" :loading="loading"
              @click="gardenSubmit"></Button>
          </div>
        </div>
        <div class="col mt-4" id="pic_garden" style="min-width: 50%">
          <img :src="pic_garden" :alt="img_flowerBedPlaceholder" style="max-height: 100%; width: 100%" class="rounded"
            id="generated_garden_pic" />
        </div>
      </div>
    </div>
    <div class="container-custom1920 px-4 py-5 glowBehindBlock-1">
      <h1 class="pb-4 mb-5 mr-auto text-center text-uppercase">
        Карта рассадки
      </h1>
      <div class="gradient-block-1 rounded p-4 d-flex align-items-center justify-content-center"
        style="min-height: 300px; max-height: 500px">
        <div id="pic_gardenMap" style="height: 80%" class="py-4">
          <img style="height: 300px; width: 100%" :src="pic_gardenMap" :alt="pic_gardenMap" class="rounded"
            id="generated_garden_mapPic" />
        </div>
      </div>
    </div>
    <div class="container-custom1920 px-0 py-5 mb-5 glowBehindBlock-1">
      <h1 class="pb-4 mr-auto text-center text-uppercase">Цветы</h1>
      <div class="d-flex flex-wrap justify-content-center" v-if="flowersGeneratedList.length > 2">
        <div class="flower-item py-4 px-4" v-for="(flower, index) in flowersGeneratedList" :key="flower.id"
          style="max-width: 700px">
          <div class="h4 fw-normal px-0">
            {{ index + 1 + ". " }}{{ formatName(flower.name) }}
          </div>
          <div class="row g-0">
            <div class="col-8 border-top-dotted-4f4f4f py-4">
              {{
                formatDescription(flower.description)
              }}
            </div>
            <div class="col ps-4" style="max-width: 300px" :id="`flower-number-${index}`">
              <img :src="getMediaPipe('images', flower.id)" :alt="flower.id" style="width: 100%" class="rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="anchorButton_toTop">
      <Button raised class="px-3 py-2 floatingButtonAnchor_1 gradient-block-1 border-bshtr-green1" type="submit"
        label="Наверх" @click="scrollToTopSmoothly">
        <img class="px-1" src="@assets/img/icon_arrow-up-Bold.svg" alt="icon_arrow-up-Bold" /></Button>
    </div>
  </div>
  <Dialog v-model:visible="dialogVisibleGen" :dismissableMask="true" modal header="Пожалуйста, подождите"
    style="color: white" :style="{ width: '20vw' }" :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    class="block-darkgreen1 p-4 rounded border-2px-bshtr-green1">
    <p class="m-0">Собираем ваш цветник в PDF!</p>
  </Dialog>
</template>

<script setup lang="ts">
import { Ref, ref, watch } from "vue";
import { postGarden } from "../services/flowers";
import { postGetFlowersByGarden } from "../services/gardens";
import { Flower } from "../entities/flower";
import VueSlider from "vue-slider-component";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import img_placeholder from "@assets/img/placeholder_noimage.png";
import img_icon_shadow_sun from "@assets/img/icon_lightIcon_1_sun.svg";
import img_icon_shadow_halfsun from "@assets/img/icon_lightIcon_2_halfsun.svg";
import img_icon_shadow_cloudyDay from "@assets/img/icon_lightIcon_3_cloudyDay.svg";
import img_flowerBedPlaceholder from "@assets/img/flowerbedGen_default.png";
import { scrollToTopSmoothly } from "@utils/scrollToFunctions";
import { getFlowerSliceCountFromGardenID } from "@utils/gardenArraySlicer";
import { createAndDownloadPdf } from "@utils/pdfGeneration";
import { formatDescription, formatName } from '@utils/textRelated';
import { getRandomInt } from '@utils/randomGen';
import { getMediaPipe } from "../services/media";
import {FlowerGenerated, WateringResult, ShadowResult} from '../entities/gensettings.interface';

const sliderValue = ref([6, 8]);
const gardenId: Ref<string> = ref<string>("0")
const flowersGeneratedList: Ref<FlowerGenerated[]> = ref<FlowerGenerated[]>([]);
defineExpose({ sliderValue });

const dialogVisibleGen = ref(false);
const loading = ref(false);

const pic_garden = ref(img_flowerBedPlaceholder);
const pic_gardenMap = ref(img_placeholder);

const generationDone = ref(false);
const switchToGeneration = async () => {
  generationDone.value = !generationDone.value;
};
const sliderMarks: Ref<Record<number, { label: string }>> = ref({
  5: {
    label: "май",
  },
  6: {
    label: "июнь",
  },
  7: {
    label: "июль",
  },
  8: {
    label: "август",
  },
  9: {
    label: "сентябрь",
  },
});

const garden_colors = [
  "белый",
  "красный",
  "желтый",
  "зеленый",
  "синий",
  "фиолетовый",
  "розовый",
];

const formData: Ref<Flower> = ref<Flower>({
  frost_resistance_zone: "1",
  light: "sun",
  watering: "often",
  period_bloosom_start: sliderValue.value[0].toString(),
  period_bloosom_end: sliderValue.value[1].toString(),
  color_main: "белый",
  color_other: "белый",
});

watch(sliderValue, ([start, end]) => {
  formData.value.period_bloosom_start = start.toString();
  formData.value.period_bloosom_end = end.toString();
});

const generationResults_shadow: ShadowResult = {
  "sun": {
    label: "Cолнце",
    icon: img_icon_shadow_sun,
  },
  "halfbody": {
    label: "Полутень",
    icon: img_icon_shadow_halfsun,
  },
  "shadow": {
    label: "Тень",
    icon: img_icon_shadow_cloudyDay,
  },
};
const generationResults_watering: WateringResult = {
  "often": {
    label: "частый",
    tooltip: "ежедневно",
  },
  "welldone": {
    label: "умеренный",
    tooltip: "через 2-3 дня",
  },
  "rare": {
    label: "редкий",
    tooltip: "раз в неделю",
  },
  "dry": {
    label: "сухой",
    tooltip: "опрыскивание",
  },
};

const generationError = ref("");

const gardenSubmit = async () => {
  if (loading.value) return;

  loading.value = true;
  generationError.value = "";

  try {
    const gardenResponse = await postGarden(formData.value);
    const gardens: string[] = gardenResponse.data.gardens;

    if (!gardens?.length) {
      throw new Error("Сервер не вернул варианты цветника");
    }

    gardenId.value = gardens[getRandomInt(gardens.length)].toString();
    pic_gardenMap.value = getMediaPipe("gardens", gardenId.value);
    pic_garden.value = getMediaPipe("flowerbands", gardenId.value);

    const flowersResponse = await postGetFlowersByGarden({ garden_id: gardenId.value });
    if (!Array.isArray(flowersResponse.data.flowers)) {
      throw new Error("Сервер не вернул список цветов");
    }
    const sliceCount = getFlowerSliceCountFromGardenID(
      Number(gardenId.value),
      flowersResponse.data.flowers.length,
    );
    flowersGeneratedList.value = flowersResponse.data.flowers.slice(0, sliceCount);

    scrollToTopSmoothly();
    generationDone.value = true;
  } catch (error) {
    generationError.value = error instanceof Error
      ? error.message
      : "Не удалось сгенерировать цветник";
  } finally {
    loading.value = false;
  }
};

// Function to create and download a PDF
const createAndDownloadPdfWithLoading = async () => {
  loading.value = true;
  dialogVisibleGen.value = true;
  try {
    const pdfFlowers: FlowerGenerated[] = flowersGeneratedList.value.map((flower) => ({
      id: flower.id,
      name: flower.name,
      description: flower.description,
      url: getMediaPipe("images", flower.id),
    }));
    await createAndDownloadPdf(gardenId.value, pdfFlowers);
  } catch (error) {
    generationError.value = "Не удалось создать PDF";
    console.error("Error creating PDF:", error);
  } finally {
    loading.value = false;
    dialogVisibleGen.value = false;
  }
};
</script>

<style lang="scss" scoped>
.gensettings {
  background-image: url("@assets/img/gen-VectorFlowers.png"),
    linear-gradient(to top, $bshtr-grad1-green1, $bshtr-grad1-green2);
  background-repeat: no-repeat;
  background-position: right;
  background-size: contain;
}

.floatingButtonAnchor_1 {
  position: fixed;
  right: 10vw;
  bottom: 10vh;
  color: white;
  aspect-ratio: 1;
  z-index: 1000;
}

.whiteBlock {
  background: #f4f4f4b2;
}

.p-button-label {
  font-weight: normal;
}

.p-button-secondary {
  color: black;
  background: var(--p-button-secondary-background);
  border: 1px solid var(--p-button-secondary-border-color);
}

.form-check-input-black:checked {
  --bs-form-check-bg-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3e%3cpath fill='none' stroke='%23212529' stroke-linecap='round' stroke-linejoin='round' stroke-width='3' d='m6 10 3 3 6-6'/%3e%3c/svg%3e");
}

.colorPicker_white {
  background-color: rgb(253, 253, 253);
}

.colorPicker_red {
  background-color: #ff3030;
}

.colorPicker_yellow {
  background-color: #fff27c;
}

.colorPicker_green {
  background-color: #207b25;
}

.colorPicker_blue {
  background-color: #3239b4;
}

.colorPicker_purple {
  background-color: #da71ff;
}

.colorPicker_pink {
  background-color: #fe8fc7;
}

.p-button-success {
  background: transparent;
  border: 2px solid #08b37e;
}

.p-button-success:not(:disabled) {
  background: transparent;
  border: 2px solid #08b37e;
  color: var(--p-button-success-hover-color);
}

.p-button-success:not(:disabled):hover {
  background: #089e6f;
  border: 2px solid #089e6f;
  color: var(--p-button-success-hover-color);
}

.p-button-label {
  font-weight: normal;
}
</style>
