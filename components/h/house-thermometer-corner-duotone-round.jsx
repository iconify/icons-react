import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.gfw1crb6q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.817 8.119l-.007.001l-.005.001l-.096.023l-.013.003l-.368.104l-.017.005l-.071.023l-.013.004l-.088.034l-.356.14l-.012.005l-.004.001l-.082.037l-.005.003l-.357.183l-.085.046l-.002.002l-.08.049l-.324.217h-.011l-.08.059l-.015.011l-.296.236l-.073.06l-.071.067l-.286.27l-.011.02l-.05.053l-.01.012l-.252.3l-.055.066l-.006.008l-.001.002l-.055.076l-.006.009l-.213.311l-.006.009l-.001.001l-.05.081l-.001.001l-.191.348l-.046.088l-.046.088v.01l-.145.348l-.005.011l-.036.094l-.002.006l-.027.085l-.114.371l-.004.015l-.022.086l-.001.006l-.08.396l-.002.011l-.014.084l-.739 4.923l-.002.012v.001l-.008.06l-.002.019l-.039.398l-.007.077l-.001.014l-.004.063v.006l-.001.071v.407l.005.154l.001.007l.039.391l.015.149l.001.009l.022.125l.003.016v.001l.001.001l.079.397h.002l.005.027V21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l2.276 1.991l-.652.746l-.059.01Z");
}

.gr22txhoh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.918 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l2.276 1.991M17 12a1.5 1.5 0 0 1 1.5 1.5v3.373A2.25 2.25 0 0 1 17 20.8m0-8.8a1.5 1.5 0 0 0-1.5 1.5v3.373A2.25 2.25 0 0 0 17 20.8");
}
</style><g class="ft5dv1b6b"><path class="gfw1crb6q"/><path class="gr22txhoh"/></g>`,
		"fallback": "coolicons:house-thermometer-corner-duotone-round",
	});
}

export default Component;
