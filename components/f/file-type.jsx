import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/dobrbdw2g.css';
import '../../css/n/nr1xifwzf.css';
import '../../css/f/fcgh800-x.css';
import '../../css/w/wz_6xqb-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="dobrbdw2g"/><path class="nr1xifwzf"/><path class="fcgh800-x"/><path class="wz_6xqb-n"/></g>`,
		"fallback": "matita:file-type",
	});
}

export default Component;
