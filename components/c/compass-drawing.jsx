import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zjp15bc5j.css';
import '../../css/n/nd3te6bbj.css';
import '../../css/g/gu4hgnbxw.css';
import '../../css/s/sn3ni1bzz.css';
import '../../css/j/j4_cfnb-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zjp15bc5j"/><path class="nd3te6bbj"/><path class="gu4hgnbxw"/><path class="sn3ni1bzz"/><path class="j4_cfnb-t"/></g>`,
		"fallback": "kubai-line:compass-drawing",
	});
}

export default Component;
