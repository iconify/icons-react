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
		"content": `<style>.b3rq94b4p {
  d: path("M4 16.5623C5.8884 18.6722 8.6326 20 11.687 20C12.9474 20 14.155 19.7739 15.2714 19.36");
}

.bzjzch97w {
  d: path("M18.2002 18.2L22.0002 22");
}

.dfi_ezbdp {
  d: path("M19 10C19 13.866 15.866 17 12 17C8.134 17 5 13.866 5 10C5 6.134 8.134 3 12 3C15.866 3 19 6.134 19 10Z");
}

.dr38o0v0m {
  d: path("M7.27441 4.83552C7.89871 5.52632 8.80991 6.84052 8.93081 8.23682C9.06211 9.75202 10.0265 10.9833 11.4997 10.9999C12.0659 11.0063 12.6385 10.5822 12.637 9.99502C12.6366 9.81352 12.6077 9.62782 12.5624 9.45702C12.4995 9.21952 12.494 8.94622 12.6247 8.66662C13.0821 7.68862 13.9818 7.42592 14.6946 6.89482C15.0108 6.65922 15.2992 6.41072 15.4264 6.21052C15.7298 5.73282 16.0333 4.84232 15.9967 4.25262");
}

.ek8qykb_o {
  d: path("M14 22H12");
}

.fdchvh6ki {
  d: path("M22.0002 18.2L18.2002 22");
}

.gb_kfrboe {
  d: path("M20.0843 15.6756C21.2905 13.9873 22.0002 11.92 22.0002 9.687C22.0002 6.6326 20.6724 3.8884 18.5625 2");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kk05o5b_l {
  d: path("M12 22V20");
}

.zexl1mbnu {
  d: path("M18.8194 11.5868C18.5711 12.3119 18.0284 13.2562 16.1455 13.2759C16.1455 13.2759 13.9497 13.2759 13.291 14.5172C12.8053 15.4325 13.0283 16.418 13.2382 16.8908");
}

.zhgqgje4f {
  d: path("M12 22H10");
}
</style><g class="hntgybcog"><path class="dfi_ezbdp"/><path class="b3rq94b4p"/><path class="gb_kfrboe"/><path class="dr38o0v0m"/><path class="zexl1mbnu"/><path class="kk05o5b_l"/><path class="zhgqgje4f"/><path class="ek8qykb_o"/><path class="bzjzch97w"/><path class="fdchvh6ki"/></g>`,
		"fallback": "solar:globe-x-linear",
	});
}

export default Component;
