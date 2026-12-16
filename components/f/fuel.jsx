import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rxy_gubid.css';
import '../../css/m/mc0c1dbmi.css';
import '../../css/n/nqxk4q07a.css';
import '../../css/j/ja-h-cm2o.css';
import '../../css/m/mvv-vwplq.css';
import '../../css/u/u50zuab8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="rxy_gubid wm-shadow"/><path class="mc0c1dbmi wm-shadow"/><path class="nqxk4q07a"/><path class="ja-h-cm2o"/><path class="mvv-vwplq"/><path class="u50zuab8n"/></g>`,
		"fallback": "withicons-brutal:fuel",
	});
}

export default Component;
