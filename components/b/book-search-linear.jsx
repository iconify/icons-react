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
		"content": `<style>.eova-tbou {
  d: path("M19.7501 20.7544C20.226 20.2769 20.5202 19.6181 20.5202 18.8907C20.5202 17.4328 19.3383 16.2507 17.8802 16.2507C16.4221 16.2507 15.2402 17.4328 15.2402 18.8907C15.2402 20.3488 16.4221 21.5307 17.8802 21.5307C18.6108 21.5307 19.2721 21.234 19.7501 20.7544Z");
}

.eua_psbgv {
  d: path("M19.75 20.7544L20.9601 21.9707");
}

.fx38fz2eg {
  d: path("M8 10.5H13");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.q2we1_wtb {
  d: path("M12.9786 16H7.8978C6.9678 16 6.5028 16 6.1213 16.1022C5.086 16.3796 4.2774 17.1883 4 18.2235");
}

.t-007b-3c {
  d: path("M8 7H16");
}

.vng74eb8m {
  d: path("M20 13.6113V8C20 5.1716 20 3.7574 19.1213 2.8787C18.2426 2 16.8284 2 14 2H10C7.1716 2 5.7574 2 4.8787 2.8787C4 3.7574 4 5.1716 4 8V16C4 18.8284 4 20.2426 4.8787 21.1213C5.7574 22 7.1716 22 10 22H13.1182");
}
</style><g class="hntgybcog"><path class="vng74eb8m"/><path class="q2we1_wtb"/><path class="t-007b-3c"/><path class="fx38fz2eg"/><path class="eua_psbgv"/><path class="eova-tbou"/></g>`,
		"fallback": "solar:book-search-linear",
	});
}

export default Component;
