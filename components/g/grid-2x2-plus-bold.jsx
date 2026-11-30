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
		"content": `<style>.abgizhdkn {
  fill: currentColor;
  d: path("M12.75 2.00098C16.9683 2.00509 19.1505 2.08019 20.5352 3.46484C21.9193 4.84896 21.9949 7.03 21.999 11.2451H12.75V2.00098Z");
}

.b5ybc4bew {
  fill: currentColor;
  d: path("M17.5 13.75C17.9142 13.75 18.25 14.0858 18.25 14.5V16.75H20.5C20.9142 16.75 21.25 17.0858 21.25 17.5C21.25 17.9142 20.9142 18.25 20.5 18.25H18.25V20.5C18.25 20.9142 17.9142 21.25 17.5 21.25C17.0858 21.25 16.75 20.9142 16.75 20.5V18.25H14.5C14.0858 18.25 13.75 17.9142 13.75 17.5C13.75 17.0858 14.0858 16.75 14.5 16.75H16.75V14.5C16.75 14.0858 17.0858 13.75 17.5 13.75Z");
}

.bvct38blc {
  fill: currentColor;
  d: path("M11.25 11.2451H2.00098C2.00514 7.03 2.08073 4.84896 3.46484 3.46484C4.84949 2.08019 7.03168 2.00509 11.25 2.00098V11.2451Z");
}

.j9h01f9wo {
  fill: currentColor;
  d: path("M11.25 21.998C7.03168 21.9939 4.84949 21.9198 3.46484 20.5352C2.07966 19.15 2.00504 16.9666 2.00098 12.7451H11.25V21.998Z");
}
</style><path class="j9h01f9wo"/><path class="b5ybc4bew"/><path class="bvct38blc"/><path class="abgizhdkn"/>`,
		"fallback": "solar:grid-2x2-plus-bold",
	});
}

export default Component;
