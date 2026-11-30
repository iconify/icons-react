import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4qsujg3w.css';
import '../../css/j/jhfal9b-m.css';
import '../../css/p/prsablbxd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s4qsujg3w"/><path class="jhfal9b-m"/><path class="prsablbxd"/></g>`,
		"fallback": "kubai-duotone:shield-user",
	});
}

export default Component;
