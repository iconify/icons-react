import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dpm8407wn.css';
import '../../css/x/xauvlvtae.css';
import '../../css/k/kf8csjb7w.css';
import '../../css/p/p18q73brv.css';
import '../../css/v/vn12v0wna.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dpm8407wn"/><path class="xauvlvtae"/><path class="kf8csjb7w"/><path class="p18q73brv"/><path clip-rule="evenodd" class="vn12v0wna"/>`,
		"fallback": "pikaicons:nft-duo-stroke",
	});
}

export default Component;
