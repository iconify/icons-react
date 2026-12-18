import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/e/et9z8882d.css';
import '../../css/v/vpop23dbh.css';
import '../../css/n/nq9rllpyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="et9z8882d"/><path class="vpop23dbh"/><path class="nq9rllpyv"/></g>`,
		"fallback": "biskit:warning",
	});
}

export default Component;
