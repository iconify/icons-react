import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hefvfybvz.css';
import '../../css/m/mpe9qrbmi.css';
import '../../css/e/e429pbbec.css';
import '../../css/w/wzd57zbqm.css';
import '../../css/f/fq6jgdccl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hefvfybvz"/><path class="mpe9qrbmi"/><path class="e429pbbec"/><path class="wzd57zbqm"/><path class="fq6jgdccl"/></g>`,
		"fallback": "biskit:scanner-barcode",
	});
}

export default Component;
