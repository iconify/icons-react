import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fdfttbm9b.css';
import '../../css/y/yw-sn55so.css';
import '../../css/i/im3kmeb4w.css';
import '../../css/x/xggghxbmo.css';
import '../../css/s/spyxhgdhb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVG7wL0OGyX" x1="14.976" x2="14.976" y1="47.818" y2="80.182" gradientUnits="userSpaceOnUse"><stop offset="0" class="fdfttbm9b"/><stop offset="1" class="yw-sn55so"/></linearGradient></defs><path fill="url(#SVG7wL0OGyX)" class="im3kmeb4w"/><path class="xggghxbmo"/><path class="spyxhgdhb"/>`,
		"fallback": "devicon:mastodon-wordmark",
	});
}

export default Component;
