import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hpmo51byv.css';
import '../../css/j/jl9c4449t.css';
import '../../css/w/whi8wk9-n.css';
import '../../css/w/wxu98ygly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hpmo51byv"/><path class="jl9c4449t"/><path class="whi8wk9-n"/><path class="wxu98ygly"/></g>`,
		"fallback": "kubai-line:footprints",
	});
}

export default Component;
