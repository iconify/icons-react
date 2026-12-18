import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ch28jmb4w.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/u/umzeb1b-s.css';
import '../../css/i/i2zjz-hmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ch28jmb4w"/><path class="sul8xtbfm"/><path class="umzeb1b-s"/><path class="i2zjz-hmw"/></g>`,
		"fallback": "biskit:document-holder-remove",
	});
}

export default Component;
