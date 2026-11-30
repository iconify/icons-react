import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wsoooh9ac.css';
import '../../css/g/gpifw7shz.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/o/o2dydi33t.css';
import '../../css/l/llk534lwt.css';
import '../../css/i/ihyblcvqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wsoooh9ac"/><path class="gpifw7shz"/><path class="nyeqy1xus"/><path class="o2dydi33t"/><path class="llk534lwt"/><path class="ihyblcvqt"/></g>`,
		"fallback": "kineticons:user-plus-filled",
	});
}

export default Component;
