import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/am577fmel.css';
import '../../css/w/wspvtybat.css';
import '../../css/f/fqi6di-7a.css';
import '../../css/g/gdak_yp1y.css';
import '../../css/r/rzd5pj79h.css';
import '../../css/b/b8bt1cbld.css';
import '../../css/b/bybma3z3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="am577fmel wm-shadow"/><path class="wm-a wspvtybat"/><path class="fqi6di-7a wm-a"/><path class="gdak_yp1y wm-k"/><path class="rzd5pj79h wm-k"/><path class="b8bt1cbld wm-k"/><path class="bybma3z3n wm-k"/>`,
		"fallback": "withicons-pastel:blinds",
	});
}

export default Component;
