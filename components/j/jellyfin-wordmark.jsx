import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zgbsngblv.css';
import '../../css/x/xdl23sb0e.css';
import '../../css/k/k_irm_dxn.css';
import '../../css/o/oisacynkv.css';
import '../../css/e/eegm83b4j.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGdHJ1wepO" x1="7.052" x2="40.413" y1="60.309" y2="79.57" gradientUnits="userSpaceOnUse"><stop offset="0" class="zgbsngblv"/><stop offset="1" class="xdl23sb0e"/></linearGradient></defs><path fill="url(#SVGdHJ1wepO)" class="k_irm_dxn"/><path fill="url(#SVGdHJ1wepO)" class="oisacynkv"/><path class="eegm83b4j"/>`,
		"fallback": "devicon:jellyfin-wordmark",
	});
}

export default Component;
