import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/daz18w6rz.css';
import '../../css/h/hd93mebnx.css';
import '../../css/m/mhtahsbnu.css';
import '../../css/y/yxnm8je8b.css';
import '../../css/n/nxy57nd7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="daz18w6rz"/><path class="hd93mebnx"/><path class="mhtahsbnu"/><path class="yxnm8je8b"/><path class="nxy57nd7p"/>`,
		"fallback": "pikaicons:syringe-injection-duo-solid",
	});
}

export default Component;
