import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b6r6x2k9z {
  stop-color: var(--svg-color--2a4f84, #2a4f84);
}

.dfb2_2btz {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  stroke: var(--svg-color--404040, #404040);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--0-25px, 0.25px);
  d: path("M28.16 24.7a1.2 1.2 0 0 0-.4.96v1.54a1.4 1.4 0 0 1-.52 1.16a2 2 0 0 1-1.23.42h-.28V28a1 1 0 0 0 .44-.26a1 1 0 0 0 .32-.78v-1.24a2 2 0 0 1 .19-1a2 2 0 0 1 .9-.62a2 2 0 0 1-1-.89a2 2 0 0 1-.1-.87V21.2a1 1 0 0 0-.27-.79a1 1 0 0 0-.48-.24v-.72h.7a1.3 1.3 0 0 1 .76.34a1.5 1.5 0 0 1 .5.75a2 2 0 0 1 .07.53v1.32a1.4 1.4 0 0 0 .38 1.03a2 2 0 0 0 .64.36v.6a1.5 1.5 0 0 0-.62.32Zm-17.69-5.24h-.25a1.3 1.3 0 0 0-.77.33a1.3 1.3 0 0 0-.5.76a3 3 0 0 0-.03.53v1.32a1.4 1.4 0 0 1-.4 1.03a2 2 0 0 1-.74.36v.6a2 2 0 0 1 .71.32a1.2 1.2 0 0 1 .43.95v1.54a1.3 1.3 0 0 0 .48 1.16a2 2 0 0 0 1.23.42h.32V28a1 1 0 0 1-.48-.25a1 1 0 0 1-.28-.78v-1.24a2 2 0 0 0-.23-1a2 2 0 0 0-.9-.62a2 2 0 0 0 1-.89a2 2 0 0 0 .13-.87V21.2a1 1 0 0 1 .24-.79a1 1 0 0 1 .43-.2h.32v-.75z");
}

.e-psgsb0d {
  d: path("M29.92 29.2a1.8 1.8 0 0 1-1.8 1.8H13.03a1.8 1.8 0 0 1-1.8-1.8v-5.71a1.8 1.8 0 0 1 1.8-1.8h15.1a1.8 1.8 0 0 1 1.8 1.8Z");
}

.iuv82n1zp {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  d: path("M13.43 25.7h-.24c-.27 0-.36-.13-.36-.4v-5.08a1 1 0 0 0-.2-.64c-.12-.12-.31-.12-.6-.12h-.6v6.08a1.4 1.4 0 0 0 .27.93a1 1 0 0 0 .86.3a6 6 0 0 0 .95-.1l.02-.38a2 2 0 0 0-.1-.58Z");
}

.j42mezbix {
  fill: var(--svg-color--7ba2db, #7ba2db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.m_ik79n2s {
  stop-color: var(--svg-color--172e4e, #172e4e);
}

.wecwn3waf {
  fill: var(--svg-color--7ba2db, #7ba2db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.yfkxthbdk {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  d: path("M24.53 24a1.5 1.5 0 0 1 1.19 1.41a1.3 1.3 0 0 1-.5 1.05a2.2 2.2 0 0 1-1.4.42a3.4 3.4 0 0 1-1.67-.46a2 2 0 0 1 .12-.5a1 1 0 0 1 .26-.43a3 3 0 0 0 1.23.37a1 1 0 0 0 .4-.08a.3.3 0 0 0 .13-.23q0-.26-.41-.4l-.5-.18q-1.1-.4-1.1-1.33a1.3 1.3 0 0 1 .46-1.06A2 2 0 0 1 24 22.1a4 4 0 0 1 .86.1a3 3 0 0 1 .77.36a1 1 0 0 1-.1.54a1 1 0 0 1-.28.42A3 3 0 0 0 24 23.2a.4.4 0 0 0-.27.08a.3.3 0 0 0-.09.2q0 .2.34.33zm-3.94 0a1.5 1.5 0 0 1 1.18 1.41a1.3 1.3 0 0 1-.49 1.05a2.2 2.2 0 0 1-1.4.42a3.4 3.4 0 0 1-1.68-.46a2 2 0 0 1 .12-.5a1 1 0 0 1 .26-.43a3 3 0 0 0 1.24.37a1 1 0 0 0 .4-.08a.3.3 0 0 0 .12-.23q0-.26-.4-.4l-.5-.18q-1.1-.4-1.1-1.32a1.3 1.3 0 0 1 .46-1.07a2 2 0 0 1 1.26-.48a4 4 0 0 1 .86.1a3 3 0 0 1 .78.36a1 1 0 0 1-.1.54a1 1 0 0 1-.29.42a3 3 0 0 0-1.24-.33a.4.4 0 0 0-.28.08a.3.3 0 0 0-.09.2q0 .2.34.33zm-2.87.06a2 2 0 0 0-.13-.75a2 2 0 0 0-.37-.59a2 2 0 0 0-.58-.39a2 2 0 0 0-.77-.23a2 2 0 0 0-.88.27a2 2 0 0 0-.63.48a2 2 0 0 0-.36.73a3 3 0 0 0-.12.91a4 4 0 0 0 .1.95a2 2 0 0 0 .33.74a1.6 1.6 0 0 0 .62.5a2 2 0 0 0 .93.2a3 3 0 0 0 1.75-.53a1.4 1.4 0 0 0-.37-.81a5 5 0 0 1-.64.2a2 2 0 0 1-.49.06a.8.8 0 0 1-.61-.22a1 1 0 0 1-.2-.58h2.31a3 3 0 0 0 .11-.94m-2.44.06a2 2 0 0 1 .17-.75a.5.5 0 0 1 .42-.2a.5.5 0 0 1 .43.2a1.3 1.3 0 0 1 .15.65v.1z");
}

.yoj2x5unv {
  stop-color: var(--svg-color--294e82, #294e82);
}
</style><defs><linearGradient id="SVG9tP6pbEw" x1=".86" x2=".86" y1="-481.2" y2="-471.89" gradientTransform="translate(19.71 502.9)" gradientUnits="userSpaceOnUse"><stop offset=".15" class="b6r6x2k9z"/><stop offset=".39" class="yoj2x5unv"/><stop offset="1" class="m_ik79n2s"/></linearGradient></defs><path class="j42mezbix"/><path class="wecwn3waf"/><path fill="url(#SVG9tP6pbEw)" transform="translate(-2.23 -2.23)" class="e-psgsb0d"/><path class="yfkxthbdk"/><path class="dfb2_2btz"/><path class="iuv82n1zp"/>`,
		"fallback": "vscode-icons:folder-type-less-opened",
	});
}

export default Component;
