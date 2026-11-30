import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bzve9wkrb.css';
import '../../css/z/zmam35iih.css';
import '../../css/a/a1e44cc0a.css';
import '../../css/w/wp9whxxzc.css';
import '../../css/d/d9t7jgbci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bzve9wkrb"/><path class="zmam35iih"/><path class="a1e44cc0a"/><path class="wp9whxxzc"/><path class="d9t7jgbci"/></g>`,
		"fallback": "kubai-line:alarm-clock",
	});
}

export default Component;
