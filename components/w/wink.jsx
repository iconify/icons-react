import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/m/mst8cubth.css';
import '../../css/y/ytsr8m0ye.css';
import '../../css/x/xxsempbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="mst8cubth"/><path class="ytsr8m0ye"/><path class="xxsempbnk"/></g>`,
		"fallback": "kubai-line:wink",
	});
}

export default Component;
