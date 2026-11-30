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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.is8f0uwob {
  d: path("M7.56689 14.1597C7.86619 17.0137 7.57359 19.5602 8.49449 20.7734C9.24569 21.7198 11.0893 21.2601 11.454 19.8294C11.7459 18.5199 11.1652 16.1912 10.866 14.1644");
}

.nq5ru3tgl {
  d: path("M19.5908 5.3999C21.4908 6.7999 22.0908 10.0999 20.7908 12.0999");
}

.sdgciib0w {
  d: path("M6.42627 9.58301L7.56727 14.1596");
}

.tt-tombba {
  d: path("M10.5601 7.10451C11.8205 6.04821 12.914 4.79121 13.8407 3.36301C14.4234 2.39321 15.9027 2.53961 16.2172 3.80101L18.9268 14.6683C18.9996 14.9605 18.9892 15.2293 18.9181 15.4625");
}

.v0lvzmbnf {
  d: path("M15.3457 15.3455C12.2136 14.0171 8.8247 13.6827 5.2963 14.5625C3.7438 14.9496 2.9681 14.3185 2.6294 12.9601C2.2907 11.6017 2.6794 10.6803 4.2319 10.2932C5.8052 9.90089 7.2407 9.30849 8.5383 8.53809");
}
</style><g class="hntgybcog"><path class="v0lvzmbnf"/><path class="tt-tombba"/><path class="sdgciib0w"/><path class="is8f0uwob"/><path class="nq5ru3tgl"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:megaphone-off-linear",
	});
}

export default Component;
