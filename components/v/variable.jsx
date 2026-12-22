import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wi7rphcyb.css';
import '../../css/u/ugqs25lli.css';
import '../../css/f/fkzdxmgbp.css';
import '../../css/m/ml0r-s47s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wi7rphcyb"/><path class="ugqs25lli"/><path class="fkzdxmgbp"/><path class="ml0r-s47s"/></g>`,
		"fallback": "matita:variable",
	});
}

export default Component;
