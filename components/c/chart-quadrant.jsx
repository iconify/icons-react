import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qz9r102-n.css';
import '../../css/n/nwdc9zbyn.css';
import '../../css/h/hbyfiubwr.css';
import '../../css/f/fn7yylbgo.css';
import '../../css/e/e3mzjlb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="qz9r102-n"/><path class="nwdc9zbyn"/><path class="hbyfiubwr"/><path class="fn7yylbgo"/><path class="e3mzjlb-f"/></g>`,
		"fallback": "kubai-line:chart-quadrant",
	});
}

export default Component;
