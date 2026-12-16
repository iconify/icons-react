import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/f2ewwv0jl.css';
import '../../css/n/nhx0lvnoc.css';
import '../../css/j/jyarlbcbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="f2ewwv0jl wm-k"/><path class="nhx0lvnoc wm-a"/><path class="jyarlbcbg wm-s"/></g>`,
		"fallback": "withicons-bauhaus:git-cherry-pick",
	});
}

export default Component;
