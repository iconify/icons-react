import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wl8xgdglq.css';
import '../../css/o/o-60-13os.css';
import '../../css/w/wwyvoboyw.css';
import '../../css/j/jga6bacwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wl8xgdglq"/><path class="o-60-13os"/><path class="wwyvoboyw"/><path class="jga6bacwl"/></g>`,
		"fallback": "kubai-line:layers-minus",
	});
}

export default Component;
