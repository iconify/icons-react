import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gfk-blbrc.css';
import '../../css/b/bwzhd2lcm.css';
import '../../css/h/hwaplwbhr.css';
import '../../css/l/l85uv_bdj.css';
import '../../css/g/gxqizy99y.css';
import '../../css/n/ngsagvb6s.css';
import '../../css/d/dmxfgnb6w.css';
import '../../css/x/xvi_ju1xq.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<linearGradient id="SVGbCMELcMW" x1="183.9" x2="483" y1="48.5" y2="258.7" gradientUnits="userSpaceOnUse"><stop offset="0" class="gfk-blbrc"/><stop offset="1" class="bwzhd2lcm"/></linearGradient><path fill="url(#SVGbCMELcMW)" class="hwaplwbhr"/><linearGradient id="SVGMNL4CbJq" x1="54.6" x2="418.3" y1="468.8" y2="299.1" gradientUnits="userSpaceOnUse"><stop offset="0" class="bwzhd2lcm"/><stop offset="1" class="gfk-blbrc"/></linearGradient><path fill="url(#SVGMNL4CbJq)" class="l85uv_bdj"/><linearGradient id="SVGNsxpp2Fu" x1="22.3" x2="22.3" y2="433.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="bwzhd2lcm"/><stop offset="1" class="gfk-blbrc"/></linearGradient><path fill="url(#SVGNsxpp2Fu)" class="gxqizy99y"/><linearGradient id="SVGczSV1cCc" x1="171" x2="283.8" y1="190.8" y2="258.8" gradientUnits="userSpaceOnUse"><stop offset="0" class="ngsagvb6s"/><stop offset="1" class="dmxfgnb6w"/></linearGradient><path fill="url(#SVGczSV1cCc)" class="xvi_ju1xq"/>`,
		"fallback": "selfhst:bytesized-hosting",
	});
}

export default Component;
