import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ui7qhmauz.css';
import '../../css/f/f3ht2mbis.css';
import '../../css/b/bflvo6byv.css';
import '../../css/d/d6rph6n5k.css';
import '../../css/u/u6zals07a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ui7qhmauz"/><path class="f3ht2mbis"/><path class="bflvo6byv"/><path class="d6rph6n5k"/><path class="u6zals07a"/></g>`,
		"fallback": "fmicon:directbox-send-broken",
	});
}

export default Component;
