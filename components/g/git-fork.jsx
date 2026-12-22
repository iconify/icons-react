import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v4mk-3b7t.css';
import '../../css/m/m_t60nbdj.css';
import '../../css/n/n3gwbto0u.css';
import '../../css/j/jetc4i6eg.css';
import '../../css/b/bkm6ep0ab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v4mk-3b7t"/><path class="m_t60nbdj"/><path class="n3gwbto0u"/><path class="jetc4i6eg"/><path class="bkm6ep0ab"/></g>`,
		"fallback": "matita:git-fork",
	});
}

export default Component;
