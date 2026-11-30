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

.q_88tdb-k {
  d: path("M11.0771 6.65141C12.1219 5.69461 13.043 4.59221 13.8406 3.36301C14.4233 2.39321 15.9026 2.53961 16.2171 3.80101L18.9267 14.6683C18.9995 14.9605 18.9891 15.2293 18.918 15.4625");
}

.sdgciib0w {
  d: path("M6.42627 9.58301L7.56727 14.1596");
}

.vgu2wbvpm {
  d: path("M15.3457 15.3456C12.2136 14.0172 8.8247 13.6828 5.2963 14.5626C3.7438 14.9497 2.9681 14.3186 2.6294 12.9602C2.2907 11.6018 2.6794 10.6804 4.2319 10.2933C5.7249 9.92099 7.0937 9.36859 8.3385 8.65479");
}
</style><g class="hntgybcog"><path class="q_88tdb-k"/><path class="vgu2wbvpm"/><path class="sdgciib0w"/><path class="is8f0uwob"/><path class="nq5ru3tgl"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:megaphone-off-broken",
	});
}

export default Component;
