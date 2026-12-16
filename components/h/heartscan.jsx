import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.d3ybi5b6v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m24.165 13.582l1.757-2.086c4.058-3.536 10.15-3.17 13.607.818S42.5 22.4 38.44 25.935S26.893 37.493 26.893 37.493c-1.931 1.921-3.853 1.921-5.784 0L9.56 25.935c-4.058-3.535-4.546-9.634-1.09-13.62c3.457-3.988 9.55-4.355 13.608-.82c10.588 10.588 10.588 12.519 18.055 12.519");
}

.kwv8zfh4n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.738 26.42h14.449l.96-1.93l.961 5.783L23.36 17.59l1.28 17.33l1.611-10.907l.64 5.774l.961-3.368h15.41");
}

.ob1ncobdt {
  fill: currentColor;
  d: path("M4.728 25.666a.76.76 0 0 1 .764.764c0 .396-.34.736-.764.736a.75.75 0 0 1-.735-.736c0-.425.34-.764.735-.764m38.544 0c.396 0 .736.34.736.764a.75.75 0 0 1-.736.736c-.425 0-.764-.34-.764-.736a.76.76 0 0 1 .764-.764");
}
</style><path class="d3ybi5b6v"/><path class="kwv8zfh4n"/><path class="ob1ncobdt"/>`,
		"fallback": "arcticons:heartscan",
	});
}

export default Component;
