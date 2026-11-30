import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/c/c4m350m1e.css';
import '../../css/r/ro_6i9bpq.css';
import '../../css/n/nbynehbnw.css';
import '../../css/w/w4wtj70md.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="c4m350m1e"/><path class="ro_6i9bpq"/><path class="nbynehbnw"/><path class="w4wtj70md"/></g>`,
		"fallback": "kineticons:padding-duotone",
	});
}

export default Component;
