import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/j/jke3u-n2u.css';
import '../../css/o/oaaz2wk9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><g class="q6jngzbaq"><path class="jke3u-n2u"/><path class="oaaz2wk9g"/></g></g>`,
		"fallback": "fmicon:emercoin-emc-twotone",
	});
}

export default Component;
