import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebr44jbob.css';
import '../../css/k/kojq65bty.css';
import '../../css/h/hd92l9-_v.css';
import '../../css/i/imlzuyb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ebr44jbob"/><path class="kojq65bty"/><path class="hd92l9-_v"/><path class="imlzuyb1o"/></g>`,
		"fallback": "kubai-line:walkie-talkie",
	});
}

export default Component;
