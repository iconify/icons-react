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
		"content": `<style>.ckrv8p6cz {
  cx: 12.38px;
  cy: 5.82px;
  fill: var(--svg-color--e8e8e8, #e8e8e8);
  rx: 10.38px;
  ry: 3.77px;
}

.d8ee9vbhw {
  cx: 12.4px;
  cy: 5.5px;
  fill: var(--svg-color--50e6ff, #50e6ff);
  rx: 7.94px;
  ry: 2.4px;
}

.fr7zlgbuc {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("M18.77 19.4v-5.5h-1.53v6.78h4.03v-1.25zM7.06 16.7a3 3 0 0 1-.84-.5a.7.7 0 0 1-.13-.53a.6.6 0 0 1 .27-.51a1.2 1.2 0 0 1 .68-.18a2.7 2.7 0 0 1 1.64.47v-1.4a4 4 0 0 0-1.64-.27a3 3 0 0 0-1.96.58a2 2 0 0 0-.67 1.47q-.02 1.25 1.63 1.98a5 5 0 0 1 1 .6a.7.7 0 0 1 .27.5a.6.6 0 0 1-.27.52a1.2 1.2 0 0 1-.73.2a2.6 2.6 0 0 1-1.85-.74v1.52a4 4 0 0 0 1.75.38a3.3 3.3 0 0 0 1.93-.52a1.8 1.8 0 0 0 .7-1.5a1.6 1.6 0 0 0-.4-1.16a4 4 0 0 0-1.38-.91m8.5 2.57a4 4 0 0 0 .55-2.08a4 4 0 0 0-.4-1.8a3 3 0 0 0-1.15-1.23a3.3 3.3 0 0 0-1.64-.43a3.6 3.6 0 0 0-1.78.45a3 3 0 0 0-1.2 1.26a4 4 0 0 0-.42 1.88a4 4 0 0 0 .4 1.72a3 3 0 0 0 1.1 1.23a3.3 3.3 0 0 0 1.64.47l1.4 1.64H16l-1.97-1.82a3 3 0 0 0 1.54-1.3m-1.52-.43a1.64 1.64 0 0 1-2.5 0a2.5 2.5 0 0 1-.46-1.63a2.4 2.4 0 0 1 .47-1.64a1.5 1.5 0 0 1 1.28-.6a1.5 1.5 0 0 1 1.23.6a2.7 2.7 0 0 1 .44 1.64a2.4 2.4 0 0 1-.46 1.68z");
}

.iburic2om {
  fill: var(--svg-color--84b6db, #84b6db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.jkq1btb-j {
  stop-color: var(--svg-color--0078d4, #0078d4);
}

.ljkmpksru {
  fill: var(--svg-color--949494, #949494);
  d: path("m25.4 29.95l.43-1.36l.76-.44l1.33.6l.85-.9l-.6-1.24l.36-.82L30 25.3v-1.2l-1.47-.43l-.43-.74l.57-1.35l-.9-.85l-1.23.6l-.8-.5l-.52-1.39H24l-.4 1.45l-.83.35l-1.43-.65l-.83.87l.7 1.37l-.32.84l-1.54.47v1.2l1.47.43l.36.83l-.64 1.4l.87.86l1.35-.7l.84.3l.56 1.48zm1.05-5.19a1.74 1.74 0 1 1 0-.01z");
}

.mggk00bou {
  fill: var(--svg-color--84b6db, #84b6db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.vsr9dcchv {
  d: path("M2 5.8v20a10.38 3.77 0 0 0 20.76 0v-20z");
}

.zy25bgblt {
  stop-color: var(--svg-color--005ba1, #005ba1);
}

.zz6upob2u {
  fill: var(--svg-color--198ab3, #198ab3);
  d: path("M6.1 6.96a22 22 0 0 1 12.6 0a7.9 2.4 0 0 1-12.6 0");
}
</style><path class="mggk00bou"/><path class="iburic2om"/><g transform="translate(8.57 8.57)scale(.71429)"><linearGradient id="SVGMXrA1czu"><stop class="zy25bgblt"/><stop offset=".52" class="jkq1btb-j"/><stop offset="1" class="zy25bgblt"/></linearGradient><path fill="url(#SVGMXrA1czu)" class="vsr9dcchv"/><ellipse class="ckrv8p6cz"/><ellipse class="d8ee9vbhw"/><path class="zz6upob2u"/><path class="fr7zlgbuc"/><path class="ljkmpksru"/></g>`,
		"fallback": "vscode-icons:folder-type-mssql-opened",
	});
}

export default Component;
