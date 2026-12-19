import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tpm70krce.css';
import '../../css/z/z0lam9lme.css';
import '../../css/n/n6-qjn08w.css';
import '../../css/o/o76dt8kkm.css';
import '../../css/t/tuxjg97hh.css';
import '../../css/x/xlt9yabid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tpm70krce"/><path class="z0lam9lme"/><path class="n6-qjn08w"/><path class="o76dt8kkm"/><path class="tuxjg97hh"/><path class="xlt9yabid"/></g>`,
		"fallback": "fmicon:user-cirlce-add-broken",
	});
}

export default Component;
