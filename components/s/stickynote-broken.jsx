import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/q/q8q5oobne.css';
import '../../css/f/fjm37cz0i.css';
import '../../css/a/a92iqzyfb.css';
import '../../css/f/f1gi8edya.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="q8q5oobne"/><path class="fjm37cz0i"/><path class="a92iqzyfb"/><path class="f1gi8edya"/><path class="tx4j8cbuu"/></g>`,
		"fallback": "fmicon:stickynote-broken",
	});
}

export default Component;
