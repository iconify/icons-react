import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn4j_711r.css';
import '../../css/z/zmuoee1bv.css';
import '../../css/w/wc5r02-tn.css';
import '../../css/q/qwcznvbho.css';
import '../../css/l/lz2ednb3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zn4j_711r"/><path class="zmuoee1bv"/><path class="wc5r02-tn"/><path class="qwcznvbho"/><path class="lz2ednb3f"/></g>`,
		"fallback": "biskit:cassette",
	});
}

export default Component;
