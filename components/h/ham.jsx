import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/wv5uj_bcx.css';
import '../../css/l/lsf90jblc.css';
import '../../css/m/mh3-jcudd.css';
import '../../css/f/fadf7tb6i.css';
import '../../css/p/p_gh8cb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="wv5uj_bcx"/><path class="lsf90jblc"/><path class="mh3-jcudd"/><path class="fadf7tb6i"/><path class="p_gh8cb1s"/></g>`,
		"fallback": "matita:ham",
	});
}

export default Component;
