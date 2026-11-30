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
		"content": `<style>.b25ogt4qk {
  d: path("M20.3263 15.5315C21.4421 14.2794 22 13.3385 22 12.2623C22 10.5916 20.6555 9.24712 17.9665 6.55812L16.1369 4.72852C14.5914 3.18292 13.8186 2.41022 12.816 2.12262C11.8134 1.83512 10.7485 2.08082 8.61882 2.57232L7.39062 2.85572C5.59882 3.26922 4.70292 3.47602 4.08942 4.08942C3.47602 4.70292 3.26922 5.59882 2.85572 7.39062L2.57232 8.61882C2.08082 10.7485 1.83512 11.8134 2.12262 12.816C2.41022 13.8186 3.18292 14.5914 4.72852 16.1369L6.55812 17.9665C9.24712 20.6555 10.5916 22 12.2623 22C13.3385 22 14.2794 21.4421 15.5315 20.3263");
}

.bzjzch97w {
  d: path("M18.2002 18.2L22.0002 22");
}

.fdchvh6ki {
  d: path("M22.0002 18.2L18.2002 22");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.nnl9eeveu {
  d: path("M10.6064 8.87903C10.6064 9.98363 9.71105 10.879 8.60645 10.879C7.50195 10.879 6.60645 9.98363 6.60645 8.87903C6.60645 7.77453 7.50195 6.87903 8.60645 6.87903C9.71105 6.87903 10.6064 7.77453 10.6064 8.87903Z");
}

.w0bu91bgv {
  d: path("M11.541 18.4998L18.52 11.5205");
}
</style><g class="hntgybcog"><path class="b25ogt4qk"/><path class="nnl9eeveu"/><path class="w0bu91bgv"/><path class="bzjzch97w"/><path class="fdchvh6ki"/></g>`,
		"fallback": "solar:tag-x-linear",
	});
}

export default Component;
