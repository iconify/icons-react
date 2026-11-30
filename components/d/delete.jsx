import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a5oxm8bec.css';
import '../../css/u/usc0f8q6z.css';
import '../../css/c/c_8qdub3o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="a5oxm8bec"/><path class="usc0f8q6z"/><path class="c_8qdub3o"/></g>`,
		"fallback": "kubai-duotone:delete",
	});
}

export default Component;
