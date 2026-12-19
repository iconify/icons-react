import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gw409zbyf.css';
import '../../css/z/zbr15teht.css';
import '../../css/a/ar1iqeenz.css';
import '../../css/a/a-ehivzuy.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/px-o6obqo.css';
import '../../css/q/qj2q6qboe.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gw409zbyf"/><path class="zbr15teht"/><path class="ar1iqeenz"/><path class="a-ehivzuy"/><g class="n52mgrb1s"><path class="px-o6obqo"/><path class="qj2q6qboe"/><path class="obcs1cbgf"/></g></g>`,
		"fallback": "fmicon:microphone-slash-2-twotone",
	});
}

export default Component;
