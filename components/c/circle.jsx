import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f1sraft5f.css';
import '../../css/g/gau3tewcp.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/x/xz-c79bai.css';
import '../../css/w/w45iqzbvk.css';
import '../../css/f/f90618khg.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGBz6Lgecr" x1="64" x2="64" y1="0" y2="128" gradientUnits="userSpaceOnUse"><stop offset="0" class="f1sraft5f"/><stop offset="1" class="gau3tewcp"/></linearGradient><linearGradient id="SVGkViJiwTb" x1="63.867" x2="63.867" y1="32.705" y2="212.087" gradientUnits="userSpaceOnUse"><stop offset="0" class="vc--wpv5i"/><stop offset="1" class="xz-c79bai"/></linearGradient></defs><path fill="url(#SVGBz6Lgecr)" class="w45iqzbvk"/><path fill="url(#SVGkViJiwTb)" class="f90618khg"/>`,
		"fallback": "devicon:circle",
	});
}

export default Component;
