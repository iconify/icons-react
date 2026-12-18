import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ch28jmb4w.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ch28jmb4w"/><path class="sul8xtbfm"/><path class="tg9x-ybvq"/><path class="uulo2fbua"/></g>`,
		"fallback": "biskit:document-holder-add",
	});
}

export default Component;
