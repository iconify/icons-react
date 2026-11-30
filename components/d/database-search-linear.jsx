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

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.owfysh-uj {
  d: path("M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6C20 3.7909 16.4183 2 12 2C7.5817 2 4 3.7909 4 6Z");
}

.qh3r6pn5t {
  d: path("M20 6V13.6113");
}

.slv365_-o {
  d: path("M4 18V6");
}

.trtopfbqb {
  d: path("M13.0952 21.9628C12.7371 21.9873 12.3715 22 12 22C7.5817 22 4 20.2091 4 18");
}

.zyb-hwbeo {
  d: path("M12.9971 15.9692C12.6704 15.9895 12.3377 16 12 16C7.5817 16 4 14.2091 4 12");
}
</style><g class="hntgybcog"><path class="slv365_-o"/><path class="qh3r6pn5t"/><path class="owfysh-uj"/><path class="zyb-hwbeo"/><path class="trtopfbqb"/><path class="eua_psbgv"/><path class="eova-tbou"/></g>`,
		"fallback": "solar:database-search-linear",
	});
}

export default Component;
