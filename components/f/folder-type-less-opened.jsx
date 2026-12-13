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
		"content": `<style>.adqe6sbrz {
  d: path("M24.35 15.84a2 2 0 0 1 1.58 1.89a1.7 1.7 0 0 1-.66 1.4a3 3 0 0 1-1.86.56a4.6 4.6 0 0 1-2.24-.62a2 2 0 0 1 .16-.67a2 2 0 0 1 .35-.57a4 4 0 0 0 1.65.5a1 1 0 0 0 .51-.12a.3.3 0 0 0 .18-.3q0-.35-.55-.53l-.65-.24q-1.48-.54-1.48-1.77a1.8 1.8 0 0 1 .62-1.42a2.6 2.6 0 0 1 1.68-.65a5 5 0 0 1 1.15.15a5 5 0 0 1 1.03.47a2 2 0 0 1-.13.73a1.2 1.2 0 0 1-.38.56a4 4 0 0 0-1.66-.45a.5.5 0 0 0-.36.1a.3.3 0 0 0-.13.28q0 .28.45.44z");
}

.b6r6x2k9z {
  stop-color: var(--svg-color--2a4f84, #2a4f84);
}

.ecu1ozp1z {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  d: path("M9.54 18.12h-.32c-.35 0-.48-.18-.48-.55V10.8a1.3 1.3 0 0 0-.27-.86c-.15-.16-.41-.16-.78-.16h-.81v8.11a2 2 0 0 0 .35 1.24a1.4 1.4 0 0 0 1.15.39a8 8 0 0 0 1.27-.12a2 2 0 0 0 .04-.5a2 2 0 0 0-.15-.8Z");
}

.fh6sozbth {
  d: path("M15.26 15.92a3 3 0 0 0-.17-1a2 2 0 0 0-.5-.79a2 2 0 0 0-.77-.5a3 3 0 0 0-1.03-.33a3 3 0 0 0-1.18.36a2 2 0 0 0-.82.65a3 3 0 0 0-.5.97a4 4 0 0 0-.15 1.2a6 6 0 0 0 .13 1.27a3 3 0 0 0 .45 1a2 2 0 0 0 .82.66a3 3 0 0 0 1.25.28a4 4 0 0 0 2.32-.71a2 2 0 0 0-.48-1.08a6 6 0 0 1-.86.26a3 3 0 0 1-.66.07a1 1 0 0 1-.81-.29a1.2 1.2 0 0 1-.27-.77h3.08a5 5 0 0 0 .16-1.25m-3.25.08a2.4 2.4 0 0 1 .21-1a.6.6 0 0 1 .56-.26a.7.7 0 0 1 .58.28a2 2 0 0 1 .2.86V16z");
}

.l347a0ufy {
  d: path("M28.56 19.82a2.4 2.4 0 0 1-2.4 2.4H6.04a2.4 2.4 0 0 1-2.4-2.4V12.2a2.4 2.4 0 0 1 2.4-2.4h20.13a2.4 2.4 0 0 1 2.4 2.4Z");
}

.m_ik79n2s {
  stop-color: var(--svg-color--172e4e, #172e4e);
}

.pwlwrwtac {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
}

.wecwn3waf {
  fill: var(--svg-color--7ba2db, #7ba2db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.x0beks5kp {
  fill: var(--svg-color--7ba2db, #7ba2db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.yoj2x5unv {
  stop-color: var(--svg-color--294e82, #294e82);
}

.zhxdo-b5a {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  stroke: var(--svg-color--404040, #404040);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--0-25px, 0.25px);
  d: path("M29.05 16.79a1.6 1.6 0 0 0-.53 1.26v2.06a1.8 1.8 0 0 1-.68 1.55a3 3 0 0 1-1.66.55h-.37v-1.03a1.2 1.2 0 0 0 .6-.33a1.4 1.4 0 0 0 .41-1.05v-1.65a2.6 2.6 0 0 1 .26-1.33a2.5 2.5 0 0 1 1.2-.84a2.5 2.5 0 0 1-1.32-1.18a3 3 0 0 1-.14-1.16v-1.52a1.5 1.5 0 0 0-.37-1.05a1 1 0 0 0-.64-.32V9.8h.93a1.7 1.7 0 0 1 1.02.45a2 2 0 0 1 .67 1a2 2 0 0 1 .09.7v1.76a2 2 0 0 0 .5 1.39a2 2 0 0 0 .85.48v.79a2 2 0 0 0-.82.42Zm-23.33-7h-.33a1.7 1.7 0 0 0-1.02.45a1.7 1.7 0 0 0-.68 1a4 4 0 0 0-.04.7v1.76a2 2 0 0 1-.54 1.4a3 3 0 0 1-.98.47v.79a3 3 0 0 1 .95.43a1.6 1.6 0 0 1 .58 1.26v2.06a1.8 1.8 0 0 0 .63 1.55a3 3 0 0 0 1.66.55h.42v-1.02a1.5 1.5 0 0 1-.64-.34a1.4 1.4 0 0 1-.38-1.05v-1.66a2.5 2.5 0 0 0-.3-1.32a2.5 2.5 0 0 0-1.2-.83a2.5 2.5 0 0 0 1.32-1.18a3 3 0 0 0 .18-1.17v-1.52a1.5 1.5 0 0 1 .32-1.05a1.3 1.3 0 0 1 .57-.27h.43v-1z");
}
</style><path class="x0beks5kp"/><path class="wecwn3waf"/><g transform="translate(8.57 13.02)scale(.71429)"><defs><linearGradient id="SVGyKO4M8Nr" x1="16.1" x2="16.1" y1="9.79" y2="22.21" gradientUnits="userSpaceOnUse"><stop offset=".15" class="b6r6x2k9z"/><stop offset=".39" class="yoj2x5unv"/><stop offset="1" class="m_ik79n2s"/></linearGradient></defs><path fill="url(#SVGyKO4M8Nr)" class="l347a0ufy"/><g class="pwlwrwtac"><path id="SVGg7odjdek" class="adqe6sbrz"/><use x="-5.25" href="#SVGg7odjdek"/><path class="fh6sozbth"/></g><path class="zhxdo-b5a"/><path class="ecu1ozp1z"/></g>`,
		"fallback": "vscode-icons:folder-type-less-opened",
	});
}

export default Component;
