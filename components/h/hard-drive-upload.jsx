import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/izjlm-txb.css';
import '../../css/b/bs0hjw3ax.css';
import '../../css/q/qew7bqb7z.css';
import '../../css/d/dqzl28brh.css';
import '../../css/t/tkhnjdb1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="izjlm-txb"/><path class="bs0hjw3ax"/><path class="qew7bqb7z"/><path class="dqzl28brh"/><path class="tkhnjdb1y"/></g>`,
		"fallback": "matita:hard-drive-upload",
	});
}

export default Component;
