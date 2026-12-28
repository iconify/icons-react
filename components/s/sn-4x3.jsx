import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x-z8n7bha.css';
import '../../css/d/dc4n8sbvy.css';
import '../../css/e/egae6-u1l.css';
import '../../css/e/erpvkhbin.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x-z8n7bha"/><path class="dc4n8sbvy"/><path class="egae6-u1l"/><path class="erpvkhbin"/>`,
		"fallback": "flag:sn-4x3",
	});
}

export default Component;
