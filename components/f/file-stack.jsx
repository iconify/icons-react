import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xmbh1fvjn.css';
import '../../css/m/mqe12abiz.css';
import '../../css/h/hilhyyred.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xmbh1fvjn"/><path class="mqe12abiz"/><path class="hilhyyred"/></g>`,
		"fallback": "matita:file-stack",
	});
}

export default Component;
