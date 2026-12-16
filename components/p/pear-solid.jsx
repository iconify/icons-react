import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/ml3-wkb2c.css';
import '../../css/j/jjv21abbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ml3-wkb2c"/><path class="jjv21abbz wm-a"/></g>`,
		"fallback": "withicons:pear-solid",
	});
}

export default Component;
