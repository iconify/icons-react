import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/u/uwrt4ugaw.css';
import '../../css/p/pqb0e6s5b.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="uwrt4ugaw"/><path class="pqb0e6s5b"/></g>`,
		"fallback": "kubai-duotone:hanger",
	});
}

export default Component;
