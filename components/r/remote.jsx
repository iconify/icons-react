import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/a2kr6fknw.css';
import '../../css/s/s8cfhoihi.css';
import '../../css/i/ily3yyakt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="a2kr6fknw"/><path class="s8cfhoihi"/><path class="ily3yyakt"/></g>`,
		"fallback": "kubai-line:remote",
	});
}

export default Component;
