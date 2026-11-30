import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y7z0cwbcm.css';
import '../../css/n/n5w_dnuex.css';
import '../../css/p/pom1eqbam.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y7z0cwbcm"/><path class="n5w_dnuex"/><path class="pom1eqbam"/></g>`,
		"fallback": "kubai-duotone:monitor-play",
	});
}

export default Component;
