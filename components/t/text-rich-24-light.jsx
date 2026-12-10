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
		"content": `<style>.t520ijvnh {
  fill: currentColor;
  d: path("M16.276 10.553c1.659-.83 3.314-.605 4.423.257s1.63 2.335 1.051 3.857l-.521 1.465l-.316.936a4 4 0 0 1-.16.397l-.782 2.203a.5.5 0 0 1-.963-.257a4.3 4.3 0 0 1-1.769.575A2.954 2.954 0 0 1 14 17.046v-.128a3.07 3.07 0 0 1 3.185-3.07l3.731.138a2.27 2.27 0 0 0-.831-2.386c-.782-.607-2.02-.823-3.361-.153a.5.5 0 1 1-.448-.894M9.571 3.005a.5.5 0 0 1 .425.432l2 16a.5.5 0 0 1-.992.125L10.434 15h-5.42l-2.056 4.7a.5.5 0 1 1-.916-.4l7-16l.039-.073a.5.5 0 0 1 .49-.222m7.577 11.844A2.07 2.07 0 0 0 15 16.918v.129c0 1.153.995 2.056 2.143 1.944a3.31 3.31 0 0 0 2.683-1.901l.433-1.217l.303-.898zM5.45 14h4.858l-1.08-8.635z");
}
</style><path class="t520ijvnh"/>`,
		"fallback": "fluent:text-rich-24-light",
	});
}

export default Component;
