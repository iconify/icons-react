import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/agk3l_g6b.css';
import '../../css/j/jbyz9qbvd.css';
import '../../css/b/b9cwigqvq.css';
import '../../css/n/npmmbhbnn.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/i/ixkpw5wnj.css';
import '../../css/r/rgod9ubiu.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/j/jxtjktpbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGuYzKAJST" x1="0" x2="0" y1="0" y2="1"><stop class="agk3l_g6b"/><stop offset="1" class="jbyz9qbvd"/></linearGradient><linearGradient id="SVGd5aRCbNH" x1="0" x2="0" y1="0" y2="1"><stop class="b9cwigqvq"/><stop offset="1" class="npmmbhbnn"/></linearGradient><linearGradient id="SVGyLy6vdEJ" x1="0" x2="0" y1="0" y2=".6"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGs8wIIcNg" class="ixkpw5wnj"/><path id="SVGjdIp7d9K" class="rgod9ubiu"/><mask id="SVG0H5mVcyt" width="32" height="32" x="-4" y="-4" maskUnits="userSpaceOnUse"><use href="#SVGs8wIIcNg" class="n1mjunbsu"/></mask></defs><use fill="url(#SVGd5aRCbNH)" href="#SVGs8wIIcNg"/><g mask="url(#SVG0H5mVcyt)"><use stroke="url(#SVGyLy6vdEJ)" href="#SVGs8wIIcNg" class="jxtjktpbg"/></g><use fill="url(#SVGuYzKAJST)" href="#SVGjdIp7d9K"/></g>`,
		"fallback": "fmicon-color:security-glass",
	});
}

export default Component;
