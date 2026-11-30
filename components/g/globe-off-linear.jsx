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

.dm_k2gd-u {
  d: path("M9.1084 9.10822C9.4088 10.0125 10.047 10.7097 10.9284 10.9282");
}

.ek8qykb_o {
  d: path("M14 22H12");
}

.foxwb8bio {
  d: path("M7.83105 4.3759C8.99555 3.5114 10.4379 3 11.9996 3C15.8656 3 18.9996 6.134 18.9996 10C18.9996 11.5617 18.4882 13.004 17.6237 14.1685");
}

.gi703nbrf {
  d: path("M4 16.5623C5.8884 18.6722 8.6326 20 11.687 20C14.0249 20 16.1811 19.2221 17.9109 17.9109");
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

.o15vogbzy {
  d: path("M13.8826 13.8826C13.6399 14.0461 13.4308 14.2537 13.291 14.5172C12.8053 15.4325 13.0283 16.418 13.2382 16.8908");
}

.pundf-b4u {
  d: path("M15.8482 15.8482C14.7441 16.5763 13.4215 17 12 17C8.134 17 5 13.866 5 9.99999C5 8.57849 5.4237 7.25589 6.1518 6.15179");
}

.s9gye6frf {
  d: path("M18.8197 11.5868C18.5975 12.2357 18.1395 13.0601 16.6963 13.2404");
}

.tooq-9bhi {
  d: path("M19.6712 16.2154C21.1268 14.4373 22.0002 12.1642 22.0002 9.687C22.0002 6.6326 20.6724 3.8884 18.5625 2");
}

.xfmf2f1ii {
  d: path("M12.5215 9.06599C12.5298 8.93659 12.5611 8.80239 12.6246 8.66659C13.082 7.68859 13.9817 7.42589 14.6945 6.89479C15.0107 6.65919 15.2991 6.41069 15.4263 6.21049C15.7297 5.73279 16.0332 4.84229 15.9966 4.25259");
}

.zhgqgje4f {
  d: path("M12 22H10");
}
</style><g class="hntgybcog"><path class="foxwb8bio"/><path class="pundf-b4u"/><path class="gi703nbrf"/><path class="tooq-9bhi"/><path class="dm_k2gd-u"/><path class="xfmf2f1ii"/><path class="s9gye6frf"/><path class="o15vogbzy"/><path class="kk05o5b_l"/><path class="zhgqgje4f"/><path class="ek8qykb_o"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:globe-off-linear",
	});
}

export default Component;
