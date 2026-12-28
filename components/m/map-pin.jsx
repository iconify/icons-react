import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xl5b-kcdg.css';
import '../../css/g/go9-21f3f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xl5b-kcdg"/><path class="go9-21f3f"/></g>`,
		"fallback": "kubai-duotone:map-pin",
	});
}

export default Component;
