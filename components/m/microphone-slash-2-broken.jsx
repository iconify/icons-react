import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gw409zbyf.css';
import '../../css/d/d6ea485wy.css';
import '../../css/u/ulurkcccp.css';
import '../../css/g/g2sk-rb3f.css';
import '../../css/z/zbr15teht.css';
import '../../css/a/ar1iqeenz.css';
import '../../css/a/a-ehivzuy.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gw409zbyf"/><path class="d6ea485wy"/><path class="ulurkcccp"/><path class="g2sk-rb3f"/><path class="zbr15teht"/><path class="ar1iqeenz"/><path class="a-ehivzuy"/><path class="obcs1cbgf"/></g>`,
		"fallback": "fmicon:microphone-slash-2-broken",
	});
}

export default Component;
