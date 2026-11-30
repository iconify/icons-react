import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/n/nbz19baur.css';
import '../../css/e/egh-4llhr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="nbz19baur"/><path class="egh-4llhr"/></g>`,
		"fallback": "kubai-duotone:subtitles",
	});
}

export default Component;
