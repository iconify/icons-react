import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h69j-cckj.css';
import '../../css/o/otu5wmb8t.css';
import '../../css/u/udl0anbpz.css';
import '../../css/j/j_27evrju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h69j-cckj"/><path class="otu5wmb8t"/><path class="udl0anbpz"/><path class="j_27evrju"/></g>`,
		"fallback": "kubai-line:target-arrow",
	});
}

export default Component;
